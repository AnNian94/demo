# Board Layout

board_bg.png: 720x720
cell/tile size: 128x128
outer padding: 20
cell gap: 10
cell step: 138
cell local top-left positions:
- x = 20 + col * 138
- y = 20 + row * 138

If the board node anchor is centered in Cocos Creator, convert local centered position as:
- x = -360 + 20 + 64 + col * 138
- y =  360 - 20 - 64 - row * 138
