import { handle } from '../../worker/app.js';

export const onRequest = ({ request, env }) => handle(request, env);
