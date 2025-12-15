function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5qKawTUFR8E":
        Script1();
        break;
      case "6R62D2t7kc3":
        Script2();
        break;
      case "5zdvZkdG02f":
        Script3();
        break;
      case "6aJpkG2UDVh":
        Script4();
        break;
      case "5wQhP9PRMVM":
        Script5();
        break;
      case "6TJgIhMyBVv":
        Script6();
        break;
      case "6CuiUuhnBS6":
        Script7();
        break;
  }
}

function Script1()
{
  var audio = document.getElementById('bgsongku');
audio.src="musikku.mp3";
audio.load();
audio.play();
audio.volume=0.0;
}

function Script2()
{
  var audio = document.getElementById('bgsongku');
audio.volume=0.0;
}

function Script3()
{
  var audio = document.getElementById('bgsongku');
audio.volume=0.1;
}

function Script4()
{
  var audio = document.getElementById('bgsongku');
audio.volume=0.2;
}

function Script5()
{
  var audio = document.getElementById('bgsongku');
audio.volume=0.3;
}

function Script6()
{
  var audio = document.getElementById('bgsongku');
audio.volume=0.4;
}

function Script7()
{
  var audio = document.getElementById('bgsongku');
audio.volume=0.5;
}

