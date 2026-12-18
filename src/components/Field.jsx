import { useId } from 'react'

/** aria-describedby арқылы қате хабарламасына байланыстырылған басқарылатын форма өрісі. */
export default function Field({ label, error, multiline = false, ...inputProps }) {
  const errorId = useId()
  const Tag = multiline ? 'textarea' : 'input'

  return (
    <label>
      {label}
      <Tag {...inputProps} aria-invalid={!!error} aria-describedby={error ? errorId : undefined} />
      {error && (
        <small id={errorId} className="form-error" role="alert">
          {error}
        </small>
      )}
    </label>
  )
}
