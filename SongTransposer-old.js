var opts= {
    chordRegex: /^[A-G][b\#]?(2|5|6|7|9|11|13|6\/9|7\-5|7\-9|7\#5|7\#9|7\+5|7\+9|7b5|7b9|7sus2|7sus4|add2|add4|add9|aug|dim|dim7|m\/maj7|m6|m7|m7b5|m9|m11|m13|maj7|maj9|maj11|maj13|mb5|m|sus|sus2|sus4)*(\/[A-G][b\#]*)*$/,
    chordReplaceRegex: /([A-G][b\#]?(2|5|6|7|9|11|13|6\/9|7\-5|7\-9|7\#5|7\#9|7\+5|7\+9|7b5|7b9|7sus2|7sus4|add2|add4|add9|aug|dim|dim7|m\/maj7|m6|m7|m7b5|m9|m11|m13|maj7|maj9|maj11|maj13|mb5|m|sus|sus2|sus4)*)/g
  };
  
    var noteKeys = [
      { name: 'Ab',  value: 0,   type: 'F' },
      { name: 'A',   value: 1,   type: 'N' },
      { name: 'A#',  value: 2,   type: 'S' },
      { name: 'Bb',  value: 2,   type: 'F' },
      { name: 'B',   value: 3,   type: 'N' },
      { name: 'C',   value: 4,   type: 'N' },
      { name: 'C#',  value: 5,   type: 'S' },
      { name: 'Db',  value: 5,   type: 'F' },
      { name: 'D',   value: 6,   type: 'N' },
      { name: 'D#',  value: 7,   type: 'S' },
      { name: 'Eb',  value: 7,   type: 'F' },
      { name: 'E',   value: 8,   type: 'N' },
      { name: 'F',   value: 9,   type: 'N' },
      { name: 'F#',  value: 10,  type: 'S' },
      { name: 'Gb',  value: 10,  type: 'F' },
      { name: 'G',   value: 11,  type: 'N' },
      { name: 'G#',  value: 0,   type: 'S' }
    ];
  
    var getKeyByName = function (name) {
        if (name.charAt(name.length-1) == "m") {
          name = name.substring(0, name.length-1);
        }
        for (var i = 0; i < noteKeys.length; i++) {
            if (name == noteKeys[i].name) {
                return noteKeys[i];
            }
        }
        alert(name+" Not known");
    };
    var getChordRoot = function (input) {
        if (input.length > 1 && (input.charAt(1) == "b" || input.charAt(1) == "#"))
            return input.substr(0, 2);
        else
            return input.substr(0, 1);
    };
    
    var getNewKey = function (oldKey, delta, targetKey) {
        var keyValue = getKeyByName(oldKey).value + delta;

        if (keyValue > 11) {
            keyValue -= 12;
        } else if (keyValue < 0) {
            keyValue += 12;
        }
        
        var i=0;
        if (keyValue == 0 || keyValue == 2 || keyValue == 5 || keyValue == 7 || keyValue == 10) {
            // Return the Flat or Sharp Key
                  for (var i=0;i<noteKeys.length;i++) {
                    if (noteKeys[i].value == keyValue && noteKeys[i].type == "S") {
                      return noteKeys[i];
                    }
                  }
       

        }
        else {
            // Return the Natural Key
            for (;i<noteKeys.length;i++) {
              if (noteKeys[i].value == keyValue) {
                return noteKeys[i];
              }
            }
        }
    };

    var getChordType = function (key) {
        switch (key.charAt(key.length - 1)) {
            case "b":
                return "F";
            case "#":
                return "S";
            default:
              return "N";
        }
    };

    var isChordLine = function (input) {
        //var tokens = input.replace(/\s+/, " ").split(" ");
		var tokens = input.replace(/\s+/, " ").split(/[\s,//]+/);
        var debugstr="";

        // Try to find tokens that aren't chords
        // if we find one we know that this line is not a 'chord' line.
        for (var i = 0; i < tokens.length; i++) {
           var token=tokens[i];
           token=token.replace(/[\n|\t|\r|\/|\.|:]/g,  "");
           
            if (!(token.length == 0) && !token.match(opts.chordRegex)) {
                return false;
              }
        }
        return true;
    };
   var wrapChords = function (input) {
        input=input.replace(/\s/g, "&nbsp;");
        var result=input.replace(opts.chordReplaceRegex, "<span class='chord'>$1</span>");

        return result;
   };

 var transposeSong = function (delta) {
        //var newKey = getKeyByName(key);

        //if (currentKey.name == newKey.name) {
        //  return;
        //}

        var c=document.getElementsByClassName("chord");
        for (var n=0; n<c.length; n++){
            var ce=c[n];
            transposeChord(ce, delta);
        }

    };
    
      var transposeChord = function (selector, delta) {
        var el = selector;
        var oldChord = el.firstChild.data;
        var oldChordRoot = getChordRoot(oldChord);
        var newChordRoot = getNewKey(oldChordRoot, delta);
        var newChord = newChordRoot.name + oldChord.substr(oldChordRoot.length);
 
        var wsLength = getNewWhiteSpaceLength(oldChord.length, newChord.length, 0);
        var wstext = makeString(" ", wsLength);
        
        el.innerHTML=newChord+wstext;

 /**       var sib = el[0].nextSibling;
        if (sib && sib.nodeType == 3 && sib.nodeValue.length > 0 && sib.nodeValue.charAt(0) != "/") {
            var wsLength = getNewWhiteSpaceLength(oldChord.length, newChord.length, sib.nodeValue.length);
            sib.nodeValue = makeString(" ", wsLength);
        }
**/
    };

    var getNewWhiteSpaceLength = function (a, b, c) {
        if (a > b)
            return (c + (a - b));
        else if (a < b)
            return (c - (b - a));
        else
            return c;
    };

    var makeString = function (s, repeat) {
        var o = [];
        for (var i = 0; i < repeat; i++) o.push(s);
        return o.join("");
    }
    

   var init=function(input){
      var output = [];
      var lines = input.split("\n");
      var line, tmp = "";

      for (var i = 0; i < lines.length; i++) {
          line = lines[i];
         
          if (isChordLine(line))
              output.push("<span>" + wrapChords(line) + "</span>");
          else
              output.push("<span>" + line + "</span>");
      };
      return output.join("<br/>");
    }



if (!document.getElementsByClassName) {
	document.getElementsByClassName = function (cn) { 
		var rx = new RegExp("(?:^|\\s)" + cn+ "(?:$|\\s)");
		var allT = document.getElementsByTagName("*"), allCN = [], ac="", i = 0, a;
			while (a = allT[i=i+1]) {
			  ac=a.className;
			  if ( ac && ac.indexOf(cn) !==-1) {
				if(ac===cn){ allCN[allCN.length] = a; continue;   }
				rx.test(ac) ? (allCN[allCN.length] = a) : 0;
			  }
			}
			
		return allCN;
	}
}
/**
getElementsByClassName = function (c) {

  var r = new Array()
  var j = 0
  var o = document.getElementsByTagName("*")
  var debugstr="";
  for(i=0;i<o.length;i++){
    debugstr+="-"+o[i].className;
    if(o[i].className == c) {
      r[j]=o[i];
      j++;
    }
  }
  alert(debugstr);

  return r;
} 
**/