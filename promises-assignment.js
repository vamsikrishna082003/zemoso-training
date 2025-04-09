//PS:Assume we are fetching the data from a rest endpoint in the get data function.
// we can simulate the same by replacing the setTimeout with fetch api and 
// executing the same in a browser.
function getdata(uid){
    return new Promise((resolve,reject) => {
        setTimeout(() => {
            console.log("fetched the data!");
            resolve("skc@gmail.com");  
        }, 4000);
    });

}

async function Email(){
    console.log("start");
    const email=await getdata("skc");  // await stops further execution until promice gets executed...
    console.log("email id of the user id is:",email);
    console.log("end");
}
Email();