function InputTypeId (id){
const handle  = document.getElementById(id).value;
const number = parseInt(handle);
return number;
}

function getInnerTextById (id){
  const value = document.getElementById(id).innerText;
  const convertValue = parseFloat(value);
  return convertValue;
}

function setInnerTextIDandValue(id,value){
    document.getElementById(id).innerText = value;

}