import { NextResponse } from 'next/server';

export function middleware(req) {
  const auth = req.headers.get('authorization');
  const expected =
    'Basic ' + btoa(`${process.env.BASIC_USER}:${process.env.BASIC_PASS}`);

  if (auth !== expected) {
    return new NextResponse('Auth required', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Secure"' },
    });
  }
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next).*)'] };
