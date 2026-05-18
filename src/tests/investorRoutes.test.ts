import {app} from '../server'
import  Request  from 'supertest'

describe('Get Investor API',()=>{
    test('Valid API',async()=>{
        const res = await Request(app).get('/sip/invest/INV001')
        console.log(`Response Got for API Test: ${JSON.stringify(res)}`)
        expect(res.statusCode).toBe(200)
        expect(res.body.investor_id).not.toBeNull()
    })
    test('Invalid API',async()=>{
        const res = await Request(app).get('/sip/invest/INV0011')
        console.log(`Response Got for API Test: ${JSON.stringify(res)}`)
        expect(res.statusCode).toBe(404)
        expect(res.body.investor_id).not.toBeNull()
    })
})