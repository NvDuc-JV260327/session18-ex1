let people = {
    name: 'Nguyễn Văn A',
    age: 22,
    adress: 'VietNam',
    phone: '0123456789'
};
for(let key in people) {
    console.log(`${key}: ${people[key]}`);
}