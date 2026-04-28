let count = 0;

const intervalId = setInterval(()=>{
    console.log('Hello isang yearner na katulad ko!!');
        count++;

        if (count === 5){
            clearInterval(intervalId);
        }
    
}, 1000)