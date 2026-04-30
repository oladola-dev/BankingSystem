
export const verifyBVN=async(bvn)=>{
 if(bvn && bvn.length===11) return {status:"success"};
 return {status:"failed"};
};
export const verifyNIN=async(nin)=>{
 if(nin && nin.length===11) return {status:"success"};
 return {status:"failed"};
};
export const interBankTransfer=async()=>({status:"success"});
