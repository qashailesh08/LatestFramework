import{test,Page} from "@playwright/test";
import { VtigerLogin } from "../../pages/com.eva.vtiger/VtigerLogin";

test.skip("TC001- Login with valid data @smoke",async ({page})=>{
    const vtobj=new VtigerLogin(page);
    await vtobj.openURLs();
    await vtobj.logindata("admin","shailesh","bluelagoon");
});
test.skip("TC002- Login with invalid data @reggresion",async ({page})=>{
    const vtobj=new VtigerLogin(page);
    await vtobj.openURLs();
    await vtobj.logindata("","","");
});