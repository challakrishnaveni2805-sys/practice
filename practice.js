 [1,2,3,4,6,7,9]

 // even,odd num

 var array=[1,2,3,4,6,7,9];
  var even=array.filter(n=>n%2==0)
  console.log(even);


   var array=[1,2,3,4,6,7,9];
  var odd=array.filter(n=>n%2!=0)
  console.log(odd);

  //// multiplication


   var array=[1,2,3,4,6,7,9];

   var mul= array.map(n=>n*2)
   console.log(mul);

   ////////////
   var array = [1, 2, 3, 4, 6, 7, 9];
var result = "";

for (var i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
        result += array[i] + ",";
    }
}
 ///even,odd with out array
var array = [1, 2, 3, 4, 6, 7, 9];
var result = "";

for (var i = 0; i < array.length; i++) {
    if (array[i] % 2 !== 0) {
        result += array[i] + ",";
    }
}

console.log(result.slice(0,-1));
///////////// flattern
[2,[3,[5]]]

var array=[2,[3,[5]]];
 var result=array.flat(Infinity)
 console.log(result);

 //////// missing num 5,8
 var array = [1, 2, 3, 4, 6, 7, 9];
  var result=[];
   var min =Math.min(...array);
   var max = Math.max(...array);

   for (i=min;i<=max;i++){

if(!array.includes(i)){

    result.push(i);
}

   }
  
   console.log(result.join(", "));

   /////count how many times

   var arr = [1, 4, 4, 5, 6, 1];
 
 
 var result = {};
 for(i=1;i < arr.length;i++){
    var num= arr[i]
if(result[num]){
result[num]++
}
else{

    result[num]=1
}

 }

 for(var key in result){
console.log(key+":" + result[key])
 }