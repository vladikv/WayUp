{
    // Задание 1
    console.log('Task 1');

    const city = 'Netishyn';
    console.log('City: ',city);

    const country = 'Ukraine';
    console.log('Country: ',country);

    let population = 36746;
    console.log('Population: ',population);

    let stadium = true;
    console.log('Is there a football field int the city(true or false): ',stadium);


    // Задание 2
    console.log('Task 2');

    let width = 70;
    console.log('The width of the rectangle: ',width);

    let high = 40;
    console.log('The high of the rectangle: ',high);

    let square = width * high;
    console.log('The square of rectangle is ',square);
    

    // Задание 3
    console.log('Task 3');

    const time = 2, speedOfFirst = 95, speedOfSecond = 114;   
    
    console.log('Time', time);
    console.log('Speed of first car(km/h): ', speedOfFirst);
    console.log('Speed of second car(km/h): ', speedOfSecond);

    let distanceOfFirst = time * speedOfFirst;
    let distanceOfSecond = time * speedOfSecond;
    let TheWholeDistance = distanceOfFirst + distanceOfSecond;
    console.log('Distance between two city is(km):  ',TheWholeDistance);
    

    //Задание 4
    console.log('Task 4');
    
    const randomNumber = Math.floor(Math.random() * 100);

    if(randomNumber < 20)
    {
        console.log("randomNumber меньше 20");
    }
    else if(randomNumber > 50)
    {
        console.log("randomNumber больше 50");
    }
    else
    {
        console.log("randomNumber больше 20, и меньше 50");
    }


    //Задание 5
    console.log('Task 5');

    const randomNumber2 = Math.floor(Math.random() * 100);

    switch(true)
    {
        case randomNumber2 < 20:
            console.log("randomNumber меньше 20");
            break;
        case randomNumber2 > 50:
            console.log("randomNumber больше 50");
            break;
        default:
            console.log("randomNumber больше 20, и меньше 50");
            break;
    }
}
