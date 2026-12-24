import { removeUnderScrSpaceBet, sliceText } from "../../utils/common";

export const LOGIN_INPUTS={
    email:  {
        name: "email",
        inputType: "inputField",
        component: "InputField",
        label: "Email",
        fullWidth: true,
        placeholder: "Type Here...",
        type: "text",
        required:true,
  
        customOptions:{
          formatValueFn:(value)=>{   
            value = sliceText(removeUnderScrSpaceBet(value),150);
           return value;
         }
          }
      },
    password:  {
        name: "email",
        inputType: "inputField",
        component: "InputField",
        label: "Email",
        fullWidth: true,
        placeholder: "Type Here...",
        type: "text",
        required:true,
  
        customOptions:{
          formatValueFn:(value)=>{   
            value = sliceText(removeUnderScrSpaceBet(value),150);
           return value;
         }
          }
      },

}