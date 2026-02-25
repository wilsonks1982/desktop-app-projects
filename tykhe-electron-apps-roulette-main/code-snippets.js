import { switchMap, filter} from 'rxjs/operators';
import { from, fromEvent, interval } from 'rxjs';
import { tap } from "rxjs/operators";
import FileSaver from "file-saver";


    // const clicks = fromEvent(document, 'click');
    // const result = clicks.pipe(switchMap(() => interval(1000)));
    // result.subscribe(x => console.log(x));
    // const observable = from([2, 30, 5, 22, 60, 1]);
    // Pipable operators - Creates new observable from an observable
    // Examples: filter,  
    // const greaterThanTen = observable.pipe(filter(x => x > 10));
    // greaterThanTen.subscribe({
    //   next: (value) => console.log("Received", value),
    //   error: (err) => console.log(err),
    //   complete: () => console.log("done")
    // });

    // store.dispatch({type: 'PING', payload: {name: "wilson"}})

    // socket$.subscribe({
    //   next: (value) => {
    //     console.log("Received on socket$" , value)
    //   }
    // })
    // var file = new File(["Hello, world!"], "hello world.txt", {type: "text/plain;charset=utf-8"});
    // FileSaver.saveAs(file);
