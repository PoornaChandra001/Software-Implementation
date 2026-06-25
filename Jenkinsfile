pipeline {
  agent any
  environment {
    IMAGE_NAME = "adaptive-fitness-frontend"
    REGISTRY = "your-registry.example.com" // replace with actual registry
  }
  stages {
    stage('Checkout') {
      steps { checkout scm }
    }
    stage('Build Docker Image') {
      steps {
        script {
          docker.build("${IMAGE_NAME}:${env.BUILD_NUMBER}", "frontend")
        }
      }
    }
    stage('Push Image') {
      when { expression { env.REGISTRY != null && env.REGISTRY != '' } }
      steps {
        withCredentials([usernamePassword(credentialsId: 'registry-creds', usernameVariable: 'REG_USER', passwordVariable: 'REG_PW')]) {
          script {
            docker.withRegistry("https://${REGISTRY}", 'registry-creds') {
              docker.image("${IMAGE_NAME}:${env.BUILD_NUMBER}").push()
            }
          }
        }
      }
    }
  }
  post {
    always { cleanWs() }
  }
}
