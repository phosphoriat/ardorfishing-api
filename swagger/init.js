(async () => {
  const spec = await fetch('/swagger/ardorfishing-seller-api.openapi.json', {cache: 'no-cache'}).then(response => response.json())

  // The docs are served by the API host itself (api.… / dev-api.…): "Try it out" goes to the same origin,
  // no CORS needed. A local preview has no matching server and keeps the full list
  const origin = window.location.origin
  const ownServers = spec.servers.filter(server => server.url.startsWith(origin + '/'))
  if (ownServers.length) {
    spec.servers = ownServers
  }

  window.ui = SwaggerUIBundle({
    spec,
    dom_id: '#swagger-ui',
    deepLinking: true,
    docExpansion: 'list',
    defaultModelsExpandDepth: 0,
    displayRequestDuration: true,
    persistAuthorization: false,
    tryItOutEnabled: false,
    presets: [SwaggerUIBundle.presets.apis],
    layout: 'BaseLayout'
  })
})()
