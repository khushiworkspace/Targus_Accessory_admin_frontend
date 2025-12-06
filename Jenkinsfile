pipeline {
    agent any

    tools {
        nodejs 'Nodejs' 
    }

    stages {
        stage('Frontend building') {
            steps {
                script {
                    withEnv(readFile('/env_var/env_front_gaf.txt').split('\n') as List) {
                        withEnv(["PATH+NODEJS=${tool 'Nodejs'}/bin"]) {
                            env.CI = "true"

                            sh 'node --version'  
                            sh 'npm --version'   
                            sh 'echo $PORT'  

                            sh 'npm install'
                            env.CI = "false"
                            sh 'npm run build'

                            //sh 'zip -q -f -r /finalzips/final.zip /var/jenkins_home/workspace/acc-admin-front'
                        }
                    }
                }
            }
        }

        stage("zipping the required files "){
            steps{
                script{
                    sh "cd /var/jenkins_home/workspace/gaf_frontend && zip -r -q ~/zips_gaf_front/final.zip build"
                    
                }
            }
        }

        // testing hook 1

        

        stage("deploy to ec2"){
            steps{
                script{
                    
                    sshagent(['GAF_frontend_server']) {
                        sh "scp ~/zips_gaf_front/final.zip ubuntu@54.67.91.186:/home/ubuntu/finalzips"
                        sh "ssh -o StrictHostKeyChecking=no ubuntu@54.67.91.186 'cd /home/ubuntu/finalzips/ && rm -rf /home/ubuntu/finalzips/build && unzip -q final.zip'"
                        sh "ssh -o StrictHostKeyChecking=no ubuntu@54.67.91.186 '/home/ubuntu/.nvm/versions/node/v16.20.0/bin/pm2 restart 0'"

                    }
                }
            }            
        }
    }
}