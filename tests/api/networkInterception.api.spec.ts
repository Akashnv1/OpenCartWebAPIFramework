// Real-time health insurance project example:

// Suppose your application displays a premium of ₹15,000.

// You want to test how the UI behaves when the premium API returns ₹20,000 or a server error.

// You can intercept the API response and provide your own response.

import{test,expect} from '@playwright/test';

test('network interception test',async({page})=>
{
    await page.route('**/api/premium',async route=>{
        await route.fulfill({
            status:200,
            contentType:'application/json',
            body:JSON.stringify({
                premium:20000,
                status:'success'

            })
        })

    })
    await page.goto('https://health.policybazaar.com/');
})

// page.route() intercepts the matching request.
// route.fulfill() returns a custom response.
// The actual backend response is replaced with our mocked response.

// Network Monitoring – capture API response, status code and timing.

// Network Interception – modify request payload, mock responses and handle failures.