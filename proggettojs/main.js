function numeri(n) {

    for (let i = 1; i <= n; i++) {
        if (i % 3==0) {
            console.log('frizz');
        } else if ( i % 5==0){
            console.log('buzz');
        }else if (i % 15===0){
            console.log('frizzbuzz');
        } else {
            console.log(i);
        }
}
}
numeri(100);