/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by:Mercy
 * Created on: Nov 2025
 * This program using radio feature
*/

// variables
let distanceToObject: number = 0                                                                                                                                                                                                                                                                                                                                                        

// setup
radio.setGroup(247)
basic.showIcon(IconNames.Happy)

// receive
radio.onReceivedString(function (receivedString) {
    basic.clearScreen()
    basic.showString(receivedString)
    basic.showIcon(IconNames.Happy)
})

// loop
while (true) {
    distanceToObject = sonar.ping(
        DigitalPin.P13,
        DigitalPin.P14,
        PingUnit.Centimeters
    )

    // if distance is less than 10
    if (distanceToObject < 10) {
        basic.clearScreen()
        basic.showNumber(distanceToObject)
        radio.sendString("Too close")
        basic.pause(1000)
    } else {
        basic.clearScreen()
        basic.showNumber(distanceToObject)
        radio.sendString("")
        basic.pause(1000)
    }
}