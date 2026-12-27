import worker from "../../worker/index";

type PagesContext = {
  request: Request;
  env: Env;
};

export function onRequest(context: PagesContext): Promise<Response> {
  return worker.fetch(context.request, context.env);
}
