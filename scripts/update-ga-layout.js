const fs = require('fs');
let code = fs.readFileSync('app/layout.tsx', 'utf8');
const oldSnippet = code.match(/\{gaId && \([\s\S]*?\)\}/);
if (oldSnippet) {
  const replacement = `{/* Google Analytics 4 Official Script placed directly in head for crawler verification */}
        {gaId && (
          <>
            <script
              async
              src={\`https://www.googletagmanager.com/gtag/js?id=\${gaId}\`}
              suppressHydrationWarning
            />
            <script
              id="google-gtag-config"
              suppressHydrationWarning
              dangerouslySetInnerHTML={{
                __html: \`
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '\${gaId}', { page_path: window.location.pathname });
                \`,
              }}
            />
          </>
        )}`;
  code = code.replace(oldSnippet[0], replacement);
  fs.writeFileSync('app/layout.tsx', code, 'utf8');
  console.log('REPLACEMENT_SUCCESS');
} else {
  console.log('MATCH_NOT_FOUND');
}

