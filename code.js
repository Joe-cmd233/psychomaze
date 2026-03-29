

var p5Inst = new p5(null, 'sketch');

window.preload = function () {
  initMobileControls(p5Inst);

  p5Inst._predefinedSpriteAnimations = {};
  p5Inst._pauseSpriteAnimationsByDefault = false;
  var animationListJSON = {"orderedKeys":["609f2788-a1cb-4783-85ce-9a2d1b7039f4","5b693bc8-a561-4a0e-9cc9-53ff9324011a","db01ce2f-a979-41d8-ba1e-7b99c8c916c4","48ffa82d-28f6-4512-a690-f4907803238c","4ff55495-84a9-4b7a-82b0-66715d5febd5","cd3d0bcc-8f63-4d3c-8470-c1f011a1607f","c1fdfab0-6db0-4342-b471-f0cf7ace1753","59142ebf-db4f-42b5-9718-4b2dd97836c3","ee2a8708-c70f-478f-9c6e-ac6de09d15eb","046c1fd1-b259-4509-aef8-188aae32727c"],"propsByKey":{"609f2788-a1cb-4783-85ce-9a2d1b7039f4":{"name":"face","sourceUrl":null,"frameSize":{"x":30,"y":30},"frameCount":1,"looping":true,"frameDelay":12,"version":"laKK1kfdj30lOInrKWaTXeS3hJz9a6Ar","loadedFromSource":true,"saved":true,"sourceSize":{"x":30,"y":30},"rootRelativePath":"assets/609f2788-a1cb-4783-85ce-9a2d1b7039f4.png"},"5b693bc8-a561-4a0e-9cc9-53ff9324011a":{"name":"pr","sourceUrl":null,"frameSize":{"x":21,"y":24},"frameCount":2,"looping":true,"frameDelay":2,"version":"j.RggJZKIc8w5rWEjXi0b2udxhakYmGo","loadedFromSource":true,"saved":true,"sourceSize":{"x":42,"y":24},"rootRelativePath":"assets/5b693bc8-a561-4a0e-9cc9-53ff9324011a.png"},"db01ce2f-a979-41d8-ba1e-7b99c8c916c4":{"name":"pl","sourceUrl":null,"frameSize":{"x":21,"y":24},"frameCount":2,"looping":true,"frameDelay":2,"version":"_HF6gCK3XLIzqD3i13LfxSi55YBiOhFa","loadedFromSource":true,"saved":true,"sourceSize":{"x":42,"y":24},"rootRelativePath":"assets/db01ce2f-a979-41d8-ba1e-7b99c8c916c4.png"},"48ffa82d-28f6-4512-a690-f4907803238c":{"name":"pd","sourceUrl":null,"frameSize":{"x":21,"y":24},"frameCount":2,"looping":true,"frameDelay":2,"version":"aooKK8_bxIOPteDwChm2HWDwyjp..450","loadedFromSource":true,"saved":true,"sourceSize":{"x":42,"y":24},"rootRelativePath":"assets/48ffa82d-28f6-4512-a690-f4907803238c.png"},"4ff55495-84a9-4b7a-82b0-66715d5febd5":{"name":"pu","sourceUrl":null,"frameSize":{"x":21,"y":24},"frameCount":2,"looping":true,"frameDelay":2,"version":"Zwo0fCjbalxY23I3mIvapIVmxApxrPJ1","loadedFromSource":true,"saved":true,"sourceSize":{"x":42,"y":24},"rootRelativePath":"assets/4ff55495-84a9-4b7a-82b0-66715d5febd5.png"},"cd3d0bcc-8f63-4d3c-8470-c1f011a1607f":{"name":"ps","sourceUrl":null,"frameSize":{"x":21,"y":24},"frameCount":1,"looping":true,"frameDelay":12,"version":"HU7H1iwbaIKk_y3jJHpErN5lWH.nDd5T","loadedFromSource":true,"saved":true,"sourceSize":{"x":21,"y":24},"rootRelativePath":"assets/cd3d0bcc-8f63-4d3c-8470-c1f011a1607f.png"},"c1fdfab0-6db0-4342-b471-f0cf7ace1753":{"name":"goal","sourceUrl":null,"frameSize":{"x":21,"y":24},"frameCount":1,"looping":true,"frameDelay":12,"version":"UwFMVrst8a.wu6Fx_kJrwPUQsbA.hIIy","loadedFromSource":true,"saved":true,"sourceSize":{"x":21,"y":24},"rootRelativePath":"assets/c1fdfab0-6db0-4342-b471-f0cf7ace1753.png"},"59142ebf-db4f-42b5-9718-4b2dd97836c3":{"name":"pill","sourceUrl":null,"frameSize":{"x":39,"y":21},"frameCount":1,"looping":true,"frameDelay":12,"version":"sGuQIdlP9ZhnJZAUNBzoYqrIekZ5H3Jy","loadedFromSource":true,"saved":true,"sourceSize":{"x":39,"y":21},"rootRelativePath":"assets/59142ebf-db4f-42b5-9718-4b2dd97836c3.png"},"ee2a8708-c70f-478f-9c6e-ac6de09d15eb":{"name":"end","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":25,"looping":true,"frameDelay":4,"version":"6iycFmrNu7XfCs0z_bituh2mJByLjSAK","loadedFromSource":true,"saved":true,"sourceSize":{"x":2000,"y":2000},"rootRelativePath":"assets/ee2a8708-c70f-478f-9c6e-ac6de09d15eb.png"},"046c1fd1-b259-4509-aef8-188aae32727c":{"name":"end+","sourceUrl":null,"frameSize":{"x":400,"y":400},"frameCount":1,"looping":true,"frameDelay":12,"version":"RCSo1SRP9wHa4eHKycy7luCUn6f8I2OW","loadedFromSource":true,"saved":true,"sourceSize":{"x":400,"y":400},"rootRelativePath":"assets/046c1fd1-b259-4509-aef8-188aae32727c.png"}}};
  var orderedKeys = animationListJSON.orderedKeys;
  var allAnimationsSingleFrame = false;
  orderedKeys.forEach(function (key) {
    var props = animationListJSON.propsByKey[key];
    var frameCount = allAnimationsSingleFrame ? 1 : props.frameCount;
    var image = loadImage(props.rootRelativePath, function () {
      var spriteSheet = loadSpriteSheet(
          image,
          props.frameSize.x,
          props.frameSize.y,
          frameCount
      );
      p5Inst._predefinedSpriteAnimations[props.name] = loadAnimation(spriteSheet);
      p5Inst._predefinedSpriteAnimations[props.name].looping = props.looping;
      p5Inst._predefinedSpriteAnimations[props.name].frameDelay = props.frameDelay;
    });
  });

  function wrappedExportedCode(stage) {
    if (stage === 'preload') {
      if (setup !== window.setup) {
        window.setup = setup;
      } else {
        return;
      }
    }
// -----

var safe = createSprite(60, 60, 120, 120);
safe.shapeColor = "black";
var grid = createGroup();

for (var x = 0; x < 400; x += 40) {
  for (var y = 0; y < 400; y += 40) {

    var bloco = createSprite(x, y, 5, 5);
    bloco.shapeColor = "black"; // disfarçado no fundo

    grid.add(bloco);
  }
}
var player = createSprite(30, 30, 12, 12);
player.shapeColor = "white";
// SAÍDA
var goal = createSprite(370, 370, 20, 20);
goal.shapeColor = "green";
goal.setAnimation("goal");
var nivel = 1;

// PAREDES
var walls = createGroup();


// MUITAS PAREDES (~220)
for (var i = 0; i < 120; i++) {
  var w = createSprite(
    randomNumber(20,380),
    randomNumber(20,380),
    randomNumber(15,30),
    randomNumber(5,10)
  );

  w.shapeColor = color(randomNumber(70,120));

  if (randomNumber(0, 5) === 0) {
    w.isMoving = true;
    w.baseX = w.x;
    w.baseY = w.y;
    w.offset = randomNumber(0, 360);
    w.baseW = w.width;
    w.baseH = w.height;
  } else {
    w.isMoving = false;
  }

  walls.add(w);
}

// INIMIGOS
var enemies = createGroup();
//e.setAnimation("face");

for (var i = 0; i < 6; i++) {
  var e = createSprite(
    randomNumber(50,350),
    randomNumber(50,350),
    12, 12
  );

  e.shapeColor = "red";

  // movimentos variados
  if (i % 2 === 0) {
    e.velocityX = randomNumber(1,3);
  } else {
    e.velocityY = randomNumber(1,3);
  }

  enemies.add(e);
}

// POWER-UP
var powerUp = createSprite(randomNumber(50,350), randomNumber(50,350), 12, 12);
powerUp.shapeColor = "cyan";



var powerAtivo = false;
var tempoPower = 0;

// ESTADO
var gameOver = false;
var venceu = false;

function resetarJogo() {

  // limpa tudo
  walls.destroyEach();
  enemies.destroyEach();
  powerUp.destroy();

  // recria paredes
  for (var i = 0; i < 120 + nivel * 10; i++) {
    var w = createSprite(
      randomNumber(20,380),
      randomNumber(20,380),
      randomNumber(15,30),
      randomNumber(5,5)
    );
    w.shapeColor = color(randomNumber(90,100));

    if (safe.isTouching(w)) {
      w.destroy();
    }
    if (safer.isTouching(w)) {
      w.destroy();
    }

    if (randomNumber(0, 5) === 0) {
      w.isMoving = true;
      w.baseX = w.x;
      w.baseY = w.y;
      w.offset = randomNumber(0, 360);
      w.baseW = w.width;
      w.baseH = w.height;
    } else {
      w.isMoving = false;
    }

    walls.add(w);
  }

  // recria inimigos
  for (var i = 0; i < 6 + nivel; i++) {
    var e = createSprite(
      randomNumber(50,350),
      randomNumber(50,350),
      12, 12
    );

    if (i % 2 === 0) {
      e.velocityX = randomNumber(1,3);
    } else {
      e.velocityY = randomNumber(1,3);
    }

    enemies.add(e);
  }

  // recria power-up
  powerUp = createSprite(randomNumber(50,350), randomNumber(50,350), 12, 12);
  powerUp.shapeColor = "cyan";
  powerUp.setAnimation("pill");

  // reseta player
  player.x = 30;
  player.y = 30;

  // estados
  gameOver = false;
  venceu = false;
  powerAtivo = false;
}

var telaFinal;

function iniciarFinal() {

  camera.x = 800;
  telaFinal = createSprite(800, 200, 400, 400);
  telaFinal.setAnimation("end");
  var numero = 1;
  var contador = setInterval(function() {
  console.log(numero);
  numero++;

  if (numero > 2) {
    clearInterval(contador); // para
    telaFinal.setAnimation("end+");
    console.log("goooood");
  }
  }, 1055); // 1000ms = 1 segundo
  console.log("good");
}

function draw() {
  background("black");
  if (!gameOver && !venceu) {

    // ZERA VELOCIDADE
    player.velocityX = 0;
    player.velocityY = 0;
    powerUp.setAnimation("pill");
    if (safe.isTouching(w)) {
      w.destroy();
    }
    if (goal.isTouching(w)) {
      w.destroy();
    }
    if (powerUp.isTouching(w)) {
      w.destroy();
    }
    if (w.isTouching(enemies)) {
      w.destroy();
    }

    // CONTROLE
    if (keyDown("up")) {
      player.velocityY = -2.5;
      player.setAnimation("pu");
    } else if (keyDown("down")) {
      player.velocityY = 2.5;
      player.setAnimation("pd");
    } else if (keyDown("left")) {
      player.velocityX = -2.5;
      player.setAnimation("pl");
    } else if (keyDown("right")) {
      player.velocityX = 2.5;
      player.setAnimation("pr");
    } else {
      player.setAnimation("ps");
    }

    // COLISÃO
    player.collide(walls);

    // INIMIGOS
    if (!powerAtivo) {
      for (var i = 0; i < enemies.length; i++) {
        var e = enemies[i];

        if (e.x > 380 || e.x < 20) e.velocityX *= -1;
        if (e.y > 380 || e.y < 20) e.velocityY *= -1;
      }
    }

    // POWER-UP
    if (w.isTouching(powerUp)) {
      powerUp.x = randomNumber(50,350);
      powerUp.y = randomNumber(50,350);
    }
    
    if (player.isTouching(powerUp)) {
      powerAtivo = true;
      tempoPower = 300;

      enemies.setVisibleEach(false);
      enemies.setVelocityEach(0, 0);

      powerUp.x = randomNumber(50,350);
      powerUp.y = randomNumber(50,350);
    }

    // DURAÇÃO
    if (powerAtivo) {
      tempoPower--;
      player.shapeColor = "cyan";

      if (tempoPower <= 0) {
        powerAtivo = false;

        enemies.setVisibleEach(true);

        // reativa movimento aleatório
        for (var ii = 0; ii < enemies.length; ii++) {
          var ee = enemies[ii];
          if (ii % 2 === 0) {
            ee.velocityX = randomNumber(1,3);
          } else {
            ee.velocityY = randomNumber(1,3);
          }
        }

        player.shapeColor = "white";
      }
    }

    // MORTE
    if (!powerAtivo && player.isTouching(enemies)) {
      gameOver = true;
    }

    // VITÓRIA
    if (player.isTouching(goal)) {
      venceu = true;
    }
  }
  

  drawSprites();

  if (gameOver) {
    fill("red");
    textSize(20);
    text("VOCÊ FOI PEGO (R)", 90, 200);;
  }

  if (venceu) {
    fill("green");
    textSize(20);
    text("VOCÊ CHEGOU (R)", 80, 200);
  }
  enemies.setAnimationEach("face");
  
  // MOSTRAR NÍVEL
fill("white");
textSize(14);
text("NÍVEL: " + nivel, 10, 20);

// RESTART
if (keyWentDown("r")) {

  if (venceu) {
    nivel++; // só sobe se ganhou
  }
  if (nivel == 5) {
    iniciarFinal();
  }

  resetarJogo();
}
grid.overlap(walls, function(g, w) {
  w.destroy();
});
}

// -----
    try { window.draw = draw; } catch (e) {}
    switch (stage) {
      case 'preload':
        if (preload !== window.preload) { preload(); }
        break;
      case 'setup':
        if (setup !== window.setup) { setup(); }
        break;
    }
  }
  window.wrappedExportedCode = wrappedExportedCode;
  wrappedExportedCode('preload');
};

window.setup = function () {
  window.wrappedExportedCode('setup');
};
