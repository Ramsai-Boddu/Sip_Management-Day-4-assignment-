import {getUser,getNetWorth,fetchBankDetails} from '../models/userModel'

describe("Get Investor Details by sending Id",()=>{
    test('check details',()=>{
        return getUser('INV001').then((data)=>{
            const d = JSON.stringify(data)
            console.log(`Investor Data: ${d}`)
            expect(data).not.toBeNull()
            expect(data.first_name).not.toBeNull()
        })
    })
})

describe('Testing netwoth model',()=>{
    test("Start",()=>{
        return getNetWorth("INV001").then((data)=>{
            const d = JSON.stringify(data)
            console.log(`Data Received: ${d}`)
            expect(d).not.toBeNull()
        })
    })
})

describe('fetchBankDetails function',()=>{
    test("Testing fetchBankDetails",()=>{
        return fetchBankDetails("INV001").then((data)=>{
            const d = JSON.stringify(data)
            console.log(`Bank Details: ${d}`)
            expect(d).not.toBeNull()
        })
    })
})


