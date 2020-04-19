pipeline {
    agent { label 'slave_ec2' }
    stages {
        stage('build') {
            steps {
                sh 'npm run build'
            }
        }
        stage('test'){
            parallel {
                stage('unit:test') {
                    steps {
                        sh 'npm install'
                        sh 'npm run test:unit'
                    }
                }
                stage('lint') {
                    steps {
                        sh 'npm run lint'
                    }
                }
            }
        }
        stage('Sanity check') {
            steps {
                input "Does the staging environment look ok?"
            }
        }

        stage('Deploy - Production') {
            steps {
                echo 'Deploying to production'
            }
        }
    }
    post {
        success {
            echo 'Pipline Success'
        }

        failure {
            echo 'Pipline Failed'
        }
    }
}
