export namespace Utility {
  export function getObjectFromFormData(data: FormData) {
    return Object.fromEntries(data.entries());
  }
}
