//1-masala
// function masala1(n) {
//   let m = 1;
//   while (m <= n) {
//     console.log(m);
//     m++;
//   }
// }
// masala1(9);

// 2-masala
// function masala2(n, m) {
//   let = 1;
//   let max = Math.max(n, m);
//   let min = Math.min(n, m);
//   javob = Math.floor(Math.random() * (max - min + 1)) + min;
//   if(n>m)console.log("1-kiritgan soninggiz katta 2-saondan");
//   else console.log("2-kiritgan soninggiz katta 1-saondan");
//   console.log(javob);
// }
// masala2(1, 30);


//3-masala
// function masala3(n) {
//     let yuzlar = Math.floor(n / 100);
//     let onlar = Math.floor((n % 100) / 10);
//     let birlar = n % 10;
//     let natija = "";
//     switch (yuzlar) {
//         case 1: natija += "bir yuz "; break;
//         case 2: natija += "ikki yuz "; break;
//         case 3: natija += "uch yuz "; break;
//         case 4: natija += "to'rt yuz "; break;
//         case 5: natija += "besh yuz "; break;
//         case 6: natija += "olti yuz "; break;
//         case 7: natija += "yetti yuz "; break;
//         case 8: natija += "sakkiz yuz "; break;
//         case 9: natija += "to'qqiz yuz "; break;
//     }
//     switch (onlar) {
//         case 1: natija += "o'n "; break;
//         case 2: natija += "yigirma "; break;
//         case 3: natija += "o'ttiz "; break;
//         case 4: natija += "qirq "; break;
//         case 5: natija += "ellik "; break;
//         case 6: natija += "oltmish "; break;
//         case 7: natija += "yetmish "; break;
//         case 8: natija += "sakson "; break;
//         case 9: natija += "to'qson "; break;
//     }
//     switch (birlar) {
//         case 1: natija += "bir"; break;
//         case 2: natija += "ikki"; break;
//         case 3: natija += "uch"; break;
//         case 4: natija += "to'rt"; break;
//         case 5: natija += "besh"; break;
//         case 6: natija += "olti"; break;
//         case 7: natija += "yetti"; break;
//         case 8: natija += "sakkiz"; break;
//         case 9: natija += "to'qqiz"; break;
//     }

//     console.log(natija.trim());
// }

// masala3(111); 


//4-masala
// function masala4(n) {
//     n = String(n);
//      let raqam = n.split('').reverse().join('');
//      console.log(raqam);
//      if (n === raqam ) {
//         console.log("Bu son palendron "+ raqam);
//      }else{
//         console.log("Bu son palendron emas "+raqam);
        
//      }
// }
// masala4(23);


//5-masala
// function masala5(n) {
//     if (n < 2) return false; 
    
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) {
//             return false;        }
//     }
//     return true;
// }
// console.log(masala5(332));  


//6-masala
// function masala6(n) {
//     if (n < 0) {
//        console.log("-1");
//     }else if(n > 0){
//        console.log("1");
//     }else{
//         console.log("0");
//     }
// }
// masala6(-123);

//7-masala
// function masala7(n) {
//     let m = 3; //nechinchi darajaga oshishini shu yerga yozing ustoz
//     console.log(n ** m);
// }
// masala7(3);


// 8-masala
// function masala8(n) {
//     let natija = n.charAt(0).toUpperCase() + n.slice(1);
//     console.log(natija);
// }
// masala8("salom");

//9-masala
// function masala9(matn, harf) {
//     let hisoblagich = 0;
//     for (let i = 0; i < matn.length; i++) {
//         if (matn[i] === harf) {
//             hisoblagich++;
//         }
//     }
//     return hisoblagich;
// }
// console.log(masala9("prograssiv", "r")); 


// 10-masala
// function masala10(yil) {
//     if ((yil % 4 === 0 && yil % 100 !== 0) || (yil % 400 === 0)) {
//         console.log(yil + " - kabisa yili");
//     } else {
//         console.log(yil + " - kabisa yili emas");
//     }
// }
// masala10(2024); 