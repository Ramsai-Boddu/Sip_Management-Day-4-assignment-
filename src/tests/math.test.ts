import {sum} from '../controller/testing';

describe("Testing Auth related",()=>{
    test("User Login Validation",()=>{
        const user = {email : "ram@gmail.com",password: null}
        expect(user.email).toBeDefined()
        expect(user.password).not.toBeNull()
    })
})

test('If 2+2 is added result should be 4',()=>{
    expect(sum(2,2)).toBe(4)
})