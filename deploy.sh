GCP Project : playground-s-11-64719464


CREATE TABLE
  student (
    student_id INT64 NOT NULL,
    student_name STRING(MAX)
  ) PRIMARY KEY (student_id);

  INSERT INTO student (student_id, student_name)
  VALUES
    (1, 'Alice'),
    (2, 'Bob'),
    (3, 'Charlie'),
    (4, 'David');

# 1. Do login
gcloud auth login

# 2. set quota project for Application Default Credentials
gcloud auth application-default set-quota-project playground-s-11-43da4d31

gcloud auth application-default login
gcloud config set project playground-s-11-43da4d31

export PROJECT_ID=$(gcloud config get-value project)
terraform apply -var="project_id=${PROJECT_ID}"