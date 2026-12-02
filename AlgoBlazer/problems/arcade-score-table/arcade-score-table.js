function scoreOnLine(playLog, place) {
    return playLog.sort((a,b)=>b-a)[place-1];
}