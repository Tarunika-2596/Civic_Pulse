pipeline {
    agent any

    options {
        timestamps()
    }

    stages {

        stage('Checkout') {
            steps {
                echo 'Fetching Civic Pulse source code'
                checkout scm
            }
        }

        stage('Build Docker Image') {
            steps {
                echo 'Building React application Docker image'

                sh 'docker build --pull -t civic-pulse:${BUILD_NUMBER} .'

                sh 'docker tag civic-pulse:${BUILD_NUMBER} civic-pulse:latest'
            }
        }

        stage('Verify Docker Image') {
            steps {
                sh 'docker image inspect civic-pulse:${BUILD_NUMBER}'

                echo 'Docker image built successfully!'
            }
        }
    }

    post {
        success {
            echo 'Civic Pulse pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }
    }
}
