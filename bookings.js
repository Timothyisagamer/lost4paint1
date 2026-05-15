export async function onRequestPost({env}){const n=Number(await env.SITE_DATA?.get('views')||0)+1;await env.SITE_DATA?.put('views',String(n));return Response.json({views:n});}
