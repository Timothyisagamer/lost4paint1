function auth(request,env){return request.headers.get('authorization')===`Bearer ${env.ADMIN_PASSWORD}`}
export async function onRequestGet({request,env}){if(!auth(request,env))return new Response('Unauthorized',{status:401});return Response.json({views:Number(await env.SITE_DATA?.get('views')||0)});}
