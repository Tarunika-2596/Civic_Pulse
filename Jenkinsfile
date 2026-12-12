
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
                echo 'Docker image verified successfully!'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKERHUB_USERNAME',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        echo "$DOCKERHUB_TOKEN" | docker login \
                            --username "$DOCKERHUB_USERNAME" \
                            --password-stdin

                        docker tag civic-pulse:${BUILD_NUMBER} \
                            "$DOCKERHUB_USERNAME/civic-pulse:${BUILD_NUMBER}"

                        docker tag civic-pulse:${BUILD_NUMBER} \
                            "$DOCKERHUB_USERNAME/civic-pulse:latest"

                        docker push "$DOCKERHUB_USERNAME/civic-pulse:${BUILD_NUMBER}"
                        docker push "$DOCKERHUB_USERNAME/civic-pulse:latest"

                        docker logout
                    '''
                }

                echo 'Docker image pushed successfully!'
            }
        }

        stage('Deploy to Amazon EKS') {
            steps {
                echo 'Deploying Civic Pulse to Amazon EKS'

                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-credentials',
                        usernameVariable: 'DOCKERHUB_USERNAME',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    )
                ]) {
                    sh '''
                        kubectl set image deployment/civicpulse \
                            civic-pulse=$DOCKERHUB_USERNAME/civic-pulse:${BUILD_NUMBER}

                        kubectl rollout status deployment/civicpulse \
                            --timeout=180s
                    '''
                }

                echo 'Civic Pulse deployed successfully to EKS!'
            }
        }
    }

    post {
        success {
            echo 'Civic Pulse CI/CD pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check console output.'
        }
    }
}
