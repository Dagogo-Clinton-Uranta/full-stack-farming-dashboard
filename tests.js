
//EXPECTING RESULTS

test('adds 2 + 3 to equal 5', () => 
    { expect(2 + 3).toBe(5); }
    );
    


    //TESTING  A FUNCTION

function sum(a, b) {
    return a + b;
  }
  
  test('adds 1 + 2 to equal 3', () => {
    expect(sum(1, 2)).toBe(3);
  });




//MOCKING A FUNCTION
//REMEMBER KEEP ALL TEST BLOCKS RELATIVELY SMALL

const fetchData = jest.fn(() => 'data');
test('mock fetchData function', () => { 
expect(fetchData()).toBe('data'); expect(fetchData).toHaveBeenCalled(); // Ensures that the function was called 
}
);


//TESTING ASYNCHRONOUS CODE 

function fetchUser() {
    return new Promise((resolve) => {
      setTimeout(() => resolve({ name: 'John' }), 1000);
    });
  }
  
  test('fetch user async test', async () => {
    const user = await fetchUser();
    expect(user.name).toBe('John');
  });


//MOCKING ASYNCHRONOUS FUNCTIONS ...LIKE API CALL
  const fetchData2 = jest.fn().mockResolvedValue('mocked data');

test('mock async function', async () => {
  const data = await fetchData();
  expect(data).toBe('mocked data');
});


// MOCKING A WHOLE MODULE E.G AXIOS MODULE
jest.mock('axios');
const axios = require('axios');

test('mock axios get request', async () => {
  axios.get.mockResolvedValue({ data: [{ dailyEmailUpdates:"lorem ipsum" }] });

  const result = await axios.get('/posts/1');
  expect(result.data).toBe([{ dailyEmailUpdates:"lorem ipsum" }]);
  expect(axios.get).toHaveBeenCalledWith('/posts/1');
});


//MOCKING A TIMER - RUNNING A FUNCTION INSIDE SET TIMEOUT - I THINK YOU NEED TO DECLARE SET TIMEOUT FIRST
jest.useFakeTimers();

test('timer test', () => {
  const callback = jest.fn();

  setTimeout(callback, 1000);
  jest.runAllTimers(); // Fast-forward time

  expect(callback).toHaveBeenCalledTimes(1);
});

//EXPECTING AN ERROR
function compileCode() {
    throw new Error('Invalid code');
  }
  
  test('throws error on invalid code', () => {
    expect(() => compileCode()).toThrow('Invalid code');
  });

  
  //MOCKING EXTERNAL APIS

const axios = require('axios');

jest.mock('axios');

test('should fetch users', async () => {
  const users = [{ name: 'John' }];
  axios.get.mockResolvedValue({ data: users });

  const response = await axios.get('/users');
  expect(response.data).toEqual(users);
  expect(axios.get).toHaveBeenCalledWith('/users');
});



///MOCKING SET TIMEOUT AND SET INTERVAL

jest.useFakeTimers();

test('testing setTimeout', () => {
  const callback = jest.fn();

  setTimeout(callback, 1000);
  expect(callback).not.toHaveBeenCalled();

  //RUN ALL TIMERS IS WHAT STARTS THE SET TIMERS AND SET INTERVALS

  jest.runAllTimers(); // Fast-forward the time
  expect(callback).toHaveBeenCalledTimes(1);
});



//FINALLY, SNAPSHOT TESTING - NOT SURE I WILL USE THIS

//Jest allows you to capture a snapshot of the current output of a 
//function/component and compare it in future test runs
//IT'S LIKE THIS USER SNAPSHOT WILL BE RUN BEFORE HAND OR SOMETHING

function getUser() {
    return { name: 'John', age: 30 };
  }
  
  test('user snapshot', () => {
    expect(getUser()).toMatchSnapshot();
  });
  


