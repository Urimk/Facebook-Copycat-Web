import { validateUsername } from "./validations";
import { validatePassword } from "./validations";

test("test user name", () => {
    expect(validateUsername("Rom")).toBe(true)
    expect(validateUsername("12345678901234567")).toBe(false)
})

test("test password", () => {
    expect(validatePassword("aasdjaodjfhg1")).toBe(false)
    expect(validatePassword("1234567")).toBe(false)
    expect(validatePassword("A123456")).toBe(false)
    expect(validatePassword("A1234567")).toBe(true)
})