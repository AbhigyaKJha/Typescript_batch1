import { Firefox } from "./Firefox";

class ChildOfFirefox extends Firefox
{
    testCase1()
    {
        let child= new ChildOfFirefox();
        child.clear();
    }
   

}