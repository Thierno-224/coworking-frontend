export interface JwtPayloadModel {
  role: string;
  sub: string;
  iat: number;
  exp: number;
}
