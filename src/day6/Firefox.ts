import { PageContext } from "./PageContext";

export class Firefox extends PageContext
{
    testCase1()
    {
        let FF= new Firefox();
        FF.click();
    }

    clear()
    {
        console.log('Clear() of Firefox ')
    }
   
    click()
    {
        console.log('Click() of Firefox is executed');
    }

}

let FF= new Firefox();
FF.click();
FF.fill('Hi');

