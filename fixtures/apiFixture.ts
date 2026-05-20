import {test as base} from '@playwright/test';

import{ApiHelper} from '../utils/apiHelper'

type ApiFixture={
    apiHelper:ApiHelper;
}

export const test=base.extend<ApiFixture>({
    apiHelper:async ({request},use)=>{
        await use(new ApiHelper(request));
    },
})
export{expect} from '@playwright/test';