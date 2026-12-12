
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
