import { MiddlewareFunction } from 'react-router-dom';

export const loggingMiddelware: MiddlewareFunction = async (
  { request },
  next,
) => {
  const start = performance.now();
  await next();
  const duration = performance.now() - start;
  console.log(`${new URL(request.url).pathname} took ${duration.toFixed(1)}ms`);
};
