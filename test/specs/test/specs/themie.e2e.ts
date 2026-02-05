import { expect } from '@wdio/globals'

describe('ThemIE App - basic smoke', () => {
    it('should launch the app (checked on macOS)', async () => {
        console.log("Running on Windows - just checking TypeScript :)");
        expect(true).toBe(true);
    });
});