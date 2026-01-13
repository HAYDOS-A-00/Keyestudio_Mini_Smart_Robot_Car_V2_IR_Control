makerbit.onIrButton(IrButton.Number_3, IrButtonAction.Pressed, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.Yellow))
})
makerbit.onIrButton(IrButton.Number_8, IrButtonAction.Pressed, function () {
    strip.showRainbow(1, 360)
})
makerbit.onIrButton(IrButton.Hash, IrButtonAction.Pressed, function () {
    kBit.led(KBitColor.White)
})
makerbit.onIrButton(IrButton.Number_0, IrButtonAction.Pressed, function () {
    kBit.led(KBitColor.Blue)
})
makerbit.onIrButton(IrButton.Number_1, IrButtonAction.Pressed, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.Red))
})
makerbit.onIrButton(IrButton.Number_4, IrButtonAction.Pressed, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.Green))
})
makerbit.onIrButton(IrButton.Number_5, IrButtonAction.Pressed, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.Blue))
})
makerbit.onIrButton(IrButton.Number_6, IrButtonAction.Pressed, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.Purple))
})
makerbit.onIrButton(IrButton.Left, IrButtonAction.Pressed, function () {
    kBit.run(KBitDir.TurnLeft, 50)
})
makerbit.onIrButton(IrButton.Number_7, IrButtonAction.Pressed, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.White))
})
makerbit.onIrButton(IrButton.Down, IrButtonAction.Pressed, function () {
    kBit.run(KBitDir.RunBack, 100)
})
makerbit.onIrButton(IrButton.Star, IrButtonAction.Pressed, function () {
    kBit.led(KBitColor.Green)
})
makerbit.onIrButton(IrButton.Up, IrButtonAction.Pressed, function () {
    kBit.run(KBitDir.RunForward, 100)
})
makerbit.onIrButton(IrButton.Number_2, IrButtonAction.Pressed, function () {
    strip.showColor(neopixel.colors(NeoPixelColors.Orange))
})
makerbit.onIrButton(IrButton.Right, IrButtonAction.Pressed, function () {
    kBit.run(KBitDir.TurnRight, 50)
})
makerbit.onIrButton(IrButton.Ok, IrButtonAction.Pressed, function () {
    kBit.carStop()
})
makerbit.onIrButton(IrButton.Number_9, IrButtonAction.Pressed, function () {
    kBit.led(KBitColor.Red)
})
let strip: neopixel.Strip = null
strip = neopixel.create(DigitalPin.P0, 24, NeoPixelMode.RGB)
makerbit.connectIrReceiver(DigitalPin.P0, IrProtocol.Keyestudio)
