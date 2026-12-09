import * as z from "zod";
export declare const AddTokenBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"AddTokenRequest">;
    client_request_token: z.ZodOptional<z.ZodString>;
    ref_id: z.ZodString;
    token: z.ZodString;
}, z.core.$strip>;
export type AddTokenBody = z.infer<typeof AddTokenBodySchema>;
export declare const AddTokenResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"AddTokenResponse">;
}, z.core.$strip>;
export type AddTokenResponse = z.infer<typeof AddTokenResponseSchema>;
export declare const RevokeTokenBodySchema: z.ZodObject<{
    '@type': z.ZodLiteral<"RevokeTokenRequest">;
    ref_id: z.ZodString;
    token: z.ZodString;
}, z.core.$strip>;
export type RevokeTokenBody = z.infer<typeof RevokeTokenBodySchema>;
export declare const RevokeTokenResponseSchema: z.ZodObject<{
    '@type': z.ZodLiteral<"RevokeTokenResponse">;
}, z.core.$strip>;
export type RevokeTokenResponse = z.infer<typeof RevokeTokenResponseSchema>;
export declare const EnclaveRequestSchema: z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"AddTokenRequest">;
    client_request_token: z.ZodOptional<z.ZodString>;
    ref_id: z.ZodString;
    token: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"RevokeTokenRequest">;
    ref_id: z.ZodString;
    token: z.ZodString;
}, z.core.$strip>]>;
export type EnclaveRequest = z.infer<typeof EnclaveRequestSchema>;
export declare const EnclaveResponseSchema: z.ZodUnion<readonly [z.ZodObject<{
    '@type': z.ZodLiteral<"AddTokenResponse">;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"RevokeTokenResponse">;
}, z.core.$strip>, z.ZodObject<{
    '@type': z.ZodLiteral<"ErrorResponse">;
    code: z.ZodString;
    message: z.ZodString;
    detail: z.ZodString;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>]>;
export type EnclaveResponse = z.infer<typeof EnclaveResponseSchema>;
export declare const EnclavePingResponseSchema: z.ZodObject<{
    ping: z.ZodLiteral<"pong">;
    timestamp: z.ZodISODateTime;
}, z.core.$strip>;
export type EnclavePingResponse = z.infer<typeof EnclavePingResponseSchema>;
//# sourceMappingURL=api.schema.d.ts.map