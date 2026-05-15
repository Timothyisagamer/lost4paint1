export async function onRequestGet({env}){const data=await env.SITE_DATA?.get('site','json');return Response.json(data||{});} 
