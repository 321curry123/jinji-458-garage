import {execFileSync} from 'node:child_process'

// Loopback only. Capture a throwaway certificate and key on stdout so no
// private file or CA needs to be created or installed on this computer.
export function temporaryTLS() {
  const pem=execFileSync(process.env.OPENSSL||'openssl',[
    'req','-x509','-newkey','ec','-pkeyopt','ec_paramgen_curve:prime256v1','-nodes','-days','1',
    '-subj','/CN=localhost','-addext','subjectAltName=IP:127.0.0.1,DNS:localhost',
    '-keyout','-','-out','-'
  ],{encoding:'utf8',stdio:['ignore','pipe','pipe']})
  const key=pem.match(/-----BEGIN PRIVATE KEY-----[\s\S]+?-----END PRIVATE KEY-----/)[0]
  const cert=pem.match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/)[0]
  return {cert,key}
}
