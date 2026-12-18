terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 6.0"
    }
  }
}

variable "project_id" {
  type    = string
  default = null
}

locals {
  values     = yamldecode(file("${path.module}/values.yaml"))
  project_id = var.project_id != null && var.project_id != "" ? var.project_id : local.values.project_id

  table_columns = join(",\n      ", [
    for col in local.values.postgres.table.columns : "${col.name} ${col.type}"
  ])

  init_sql = <<-SQL
    CREATE TABLE IF NOT EXISTS ${local.values.postgres.table.name} (
      ${local.table_columns}
    );
  SQL
}

provider "google" {
  project = local.project_id
  region  = local.values.region
}

resource "google_project_service" "sqladmin" {
  project = local.project_id
  service = local.values.sqladmin.service

  # Keep the API enabled on `terraform destroy` so other resources/environments aren't disrupted
  disable_on_destroy = local.values.sqladmin.disable_on_destroy
}

resource "google_sql_database_instance" "postgres_sandbox" {
  name             = local.values.postgres.name
  database_version = local.values.postgres.database_version
  region           = local.values.postgres.region
  project          = local.project_id

  deletion_protection = local.values.postgres.deletion_protection

  depends_on = [
    google_project_service.sqladmin
  ]

  settings {
    edition           = local.values.postgres.edition
    tier              = local.values.postgres.tier
    availability_type = local.values.postgres.availability_type
    disk_size         = local.values.postgres.disk_size
    disk_type         = local.values.postgres.disk_type
  }
}

resource "google_sql_database" "app_db" {
  name     = local.values.postgres.database_name
  instance = google_sql_database_instance.postgres_sandbox.name
}

resource "google_sql_user" "app_user" {
  name     = local.values.postgres.user_name
  instance = google_sql_database_instance.postgres_sandbox.name
  password = local.values.postgres.user_password
}

resource "terraform_data" "init_table" {
  triggers_replace = [
    md5(local.init_sql),
    google_sql_database.app_db.id,
    google_sql_user.app_user.id,
  ]

  depends_on = [
    google_sql_database.app_db,
    google_sql_user.app_user,
  ]

  provisioner "local-exec" {
    command = "npm --prefix ${path.module} install --no-audit --no-fund && node ${path.module}/init_table.mjs"
    environment = {
      INSTANCE_CONNECTION_NAME = google_sql_database_instance.postgres_sandbox.connection_name
      DB_USER                  = google_sql_user.app_user.name
      DB_PASSWORD              = google_sql_user.app_user.password
      DB_NAME                  = google_sql_database.app_db.name
      INIT_SQL                 = local.init_sql
    }
  }
}
