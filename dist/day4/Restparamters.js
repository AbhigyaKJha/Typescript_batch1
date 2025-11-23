function addition(...nums) {
    let total = 0;
    for (let i = 0; i < nums.length; i++) {
        total = total + nums[i];
    }
    console.log(total);
}
addition(10, 20, 30, 40, 50, 60);
