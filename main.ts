/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by:Mercy
 * Created on: Nov 2025
 * This program using radio feature
*/

let distanceOfObject: number = 0

// cleanse
radio.setGroup(39)
basic.clearScreen()
basic.showIcon(IconNames.Happy)

// grab distance
while (true) {
    distanceOfObject = sonar.ping(
        DigitalPin.P12,
        DigitalPin.P13,
        PingUnit.Centimeters
    )
    if (distanceOfObject < 10){

        radio.sendString("Too Close")
    }
    radio.onReceivedString(function(receivedString: string) {
        basic.clearScreen()
        basic.showString(receivedString)
        basic.showIcon(IconNames.Happy)   
    })
}
