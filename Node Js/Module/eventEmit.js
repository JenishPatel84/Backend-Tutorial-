// function abc() {
//     console.log('abc function called');
// }
// abc();

const EventEmitter = require('events');

const event = new EventEmitter();

event.on('greet', (name, age) => {
    console.log(`Hello, ${name}! You are ${age} years old.`);
});

event.emit('greet', 'My name is jenish', 25);

event.emit('greet', 'krunal', 24);

// once
event.once('once', (name, age) => {
    console.log(`Once: Hello, ${name}! You are ${age} years old.`);
});

event.emit('once', 'Rahul', 30);
event.emit('once', 'Virat', 30); // This will not trigger the listener again

// Remove listener
const callbackEvent = (name, age) => {
    console.log(`Removed: Hello, ${name}! You are ${age} years old.`);
}
event.on('remove', callbackEvent);
event.emit('remove', 'Removed Event', 40);

event.removeListener('remove', callbackEvent);
event.emit('remove', 'Removed Event', 40); // This will not trigger the listener again