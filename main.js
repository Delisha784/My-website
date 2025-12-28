let text=document.getElementById('textbox');
let camera=document.getElementById('camera');

let speechrecognition= window.webkitSpeechRecognition;
let recognition= new speechrecognition;

function start() {
	text.innerText="";
	console.log("Recognition started");
	recognition.start();
}

recognition.onresult=function(event){
	console.log(event);
	var content=event.results[0][0].transcript;
	text.innerText=content;
	if (content.toLowerCase().includes("my selfie please")) {
		console.log("Taking selfie....");
		speaknNcapture();
	}
}

function speaknNcapture(){
	var  synth=window.speechSynthesis;
	var utterthis=new SpeechSynthesisUtterance("Taking your selfie in 5 sec");
	synth.speak(utterthis);
	setTimeout(function(){
		capture();	
	},5000);
}

function capture(){
	Webcam.snap(function(data_uri){
		document.getElementById("result").innerHTML="<img src='"+data_uri+"'>"
})
}

Webcam.attach(camera);

Webcam.set({
	width:350,
	height: 250,
	image_format: "jpg",
	jpg_quality: 90
})