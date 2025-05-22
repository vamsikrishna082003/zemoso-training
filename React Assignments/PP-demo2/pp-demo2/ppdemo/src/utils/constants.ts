export const TYPO_DATA ={
    placeholder:"searchhere"
}
export interface DATA_TYPE {
    date:string;
    coinname:string;
    from:string;
    statu:string;
    amount1:string;
    amount2:string;
    icon: string;
    alt: string;
}
 
 export const TABLE_DATA:DATA_TYPE[] = [
    {
    date:"Feb28",
    coinname:"Bitcoin",
    from:"Badgly",
    statu:"Purchased",
    amount1:"+0.00010 BTC",
    amount2:"+$900",
    icon: "/Icon1.svg",
    alt: "Bitcoin Icon",
    },
    {
    date:"Feb25",
    coinname:"Etherium",
    from:"Jane Cooper",
    statu:"Purchased",
    amount1:"+0.0230 BTC",
    amount2:"+$1,800",
    icon: "/Icon2.svg",
    alt: "Etherium Icon",
    },
    {
    date:"Feb20",
    coinname:"Cardano",
    from:"Leslie Alexander",
    statu:"Purchased",
    amount1:"+0.0030 BTC",
    amount2:"+$1,200",
    icon: "/Icon3.svg",
    alt: "Cardano Icon",
    }
 ]