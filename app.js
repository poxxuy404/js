const arr = [12, "salom", 7, "dunyo", 20, 3, "javascript", 45, 8, "dastur", 100, 5];

// 1.
for (let i = 0; i < arr.length; i++) {
    if (i % 2 == 0) console.log(arr[i]);
}

// 2. 
for (let i = 0; i < arr.length; i++) {
    if (i % 2 == 1) console.log(arr[i]);
}

// 3.
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'number' && arr[i] % 2 == 1) console.log(arr[i]);
}

// 4. 
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'number' && arr[i] % 2 == 0) console.log(arr[i]);
}

// 5. 
for (let i = 0; i < arr.length; i++) {
    if (i % 2 == 0 && typeof arr[i] == 'number' && arr[i] % 2 == 1) console.log(arr[i]);
}

// 6. 
for (let i = 0; i < arr.length; i++) {
    if (i % 2 == 1 && typeof arr[i] == 'number' && arr[i] % 2 == 1) console.log(arr[i]);
}

// 7.
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'string') console.log(arr[i]);
}

// 8.
let max = -Infinity;
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'number' && arr[i] > max) max = arr[i];
}
console.log(max);

// 9. 
let min = Infinity;
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'number' && arr[i] < min) min = arr[i];
}
console.log(min);

// 10.
console.log(max - min);

// 11. 
let long = "";
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'string' && arr[i].length > long.length) long = arr[i];
}
console.log(long);

// 12. 
let sum = 0;
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'number') sum += arr[i];
}
console.log(sum);

// 13.
let s = 0;
for (let i = 0; i < arr.length; i++) {
    if (i % 2 == 1 && typeof arr[i] == 'number') s += arr[i];
}
console.log(s);

// 14.
let jp = 1, tp = 1;
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'number') {
        if (arr[i] % 2 == 0) jp *= arr[i];
        else tp *= arr[i];
    }
}
console.log(jp - tp);

// 15. 
const a = [10, 20, 30, 40, 50, 60];
let y1 = 0, y2 = 0, m = a.length / 2;
for (let i = 0; i < m; i++) y1 += a[i];
for (let i = m; i < a.length; i++) y2 += a[i];
console.log(y1 - y2);

// 16. 
const b = [10, 20, 30, 40, 50];
let mid = Math.floor(b.length / 2);
let x1 = 0, x2 = 0;
for (let i = 0; i < mid; i++) x1 += b[i];
for (let i = mid + 1; i < b.length; i++) x2 += b[i];
console.log((x1 + x2) / b[mid]);

// 17. 
let short = "";
for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] == 'string' && (short == "" || arr[i].length < short.length)) {
        short = arr[i];
    }
}
let rev = "";
for (let i = short.length - 1; i >= 0; i--) rev += short[i];
console.log(rev);

// 18.
const mix = [12, "hello", true, 45, false, "world", 78, true];
for (let i = 0; i < mix.length; i++) if (typeof mix[i] == 'string') console.log(mix[i]);
for (let i = 0; i < mix.length; i++) if (typeof mix[i] == 'number') console.log(mix[i]);
for (let i = 0; i < mix.length; i++) if (typeof mix[i] == 'boolean') console.log(mix[i]);

// 19. 
const nums = [5, 22, 48, 7, 100, 34, 9, 56, 3];
for (let i = 0; i < nums.length; i++) {
    if (nums[i] >= 10 && nums[i] <= 99 && nums[i] % 2 == 0) console.log(nums[i]);
}

// 20.
let r = [];
for (let i = arr.length - 1; i >= 0; i--) r.push(arr[i]);
console.log(r)