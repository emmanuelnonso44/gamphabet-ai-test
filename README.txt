GAMPHABET AI test (separate from your live app and live Worker)

1. On GitHub, make a NEW private repository named: gamphabet-ai-test
2. Upload these files to its top level: worker.js, page.js, wrangler.toml, README.txt
3. In Cloudflare: Workers & Pages > Create > Import a repository > gamphabet-ai-test > Deploy
4. Open the new Worker > Settings > Variables and Secrets > Add
   Type: Secret   Name: ACCESS_CODE   Value: your own code, 10 or more characters
5. Open the Worker's workers.dev address on your phone.

Do not put your access code in any file or on GitHub.
Keep the Cloudflare account on the Free plan while testing, so AI use stops at the daily allowance instead of billing you.
Updating: upload worker.js, page.js and README.txt to the same repository.
This test has ONE shared access code. It is not yet a system for selling codes.
