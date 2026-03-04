import { EventEmitter } from 'events';

class UpdateEmitter extends EventEmitter {
  emitUpdate() {
    this.emit('update');
  }
}

const updateEmitter = new UpdateEmitter();
export default updateEmitter;
