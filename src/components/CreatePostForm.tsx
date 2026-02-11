// components/CreatePostForm.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function CreatePostForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    body: '',
    userId: 1
  })
  const [errors, setErrors] = useState({
    title: '',
    body: ''
  })

  const validateForm = () => {
    let isValid = true
    const newErrors = { title: '', body: '' }

    if (!formData.title.trim()) {
      newErrors.title = 'العنوان مطلوب'
      isValid = false
    } else if (formData.title.length < 5) {
      newErrors.title = 'العنوان يجب أن يكون 5 أحرف على الأقل'
      isValid = false
    }

    if (!formData.body.trim()) {
      newErrors.body = 'المحتوى مطلوب'
      isValid = false
    } else if (formData.body.length < 10) {
      newErrors.body = 'المحتوى يجب أن يكون 10 أحرف على الأقل'
      isValid = false
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) throw new Error('Failed to create post')

      const data = await response.json()
      console.log('Post created:', data)

      // Success message
      alert('✅ تم إنشاء المقال بنجاح!')
      
      // Reset form
      setFormData({ title: '', body: '', userId: 1 })
      
      // Redirect to home or posts page
      router.push('/')
    } catch (error) {
      console.error('Error creating post:', error)
      alert('❌ حدث خطأ أثناء إنشاء المقال')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="p-6 sm:p-8 lg:p-12">
          {/* Title Input */}
          <div className="mb-8">
            <label htmlFor="title" className="flex items-center text-base font-bold text-gray-800 mb-3">
              <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">1</span>
              عنوان المقال 
              <span className="text-red-500 ml-1">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="اكتب عنواناً جذاباً لمقالك..."
              className={`w-full px-5 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 ${
                errors.title
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50'
                  : 'border-gray-200 focus:border-blue-500 focus:ring-blue-100 bg-white hover:border-gray-300'
              }`}
            />
            {errors.title && (
              <div className="mt-3 flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
                <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium text-red-700">{errors.title}</span>
              </div>
            )}
          </div>

          {/* Body Textarea */}
          <div className="mb-8">
            <label htmlFor="body" className="flex items-center text-base font-bold text-gray-800 mb-3">
              <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">2</span>
              محتوى المقال 
              <span className="text-red-500 ml-1">*</span>
            </label>
            <textarea
              id="body"
              name="body"
              value={formData.body}
              onChange={handleChange}
              placeholder="شارك أفكارك ومعرفتك مع القراء..."
              rows={10}
              className={`w-full px-5 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-4 transition-all duration-300 resize-none ${
                errors.body
                  ? 'border-red-300 focus:border-red-500 focus:ring-red-100 bg-red-50'
                  : 'border-gray-200 focus:border-blue-500 focus:ring-blue-100 bg-white hover:border-gray-300'
              }`}
            />
            {errors.body && (
              <div className="mt-3 flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
                <svg className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span className="text-sm font-medium text-red-700">{errors.body}</span>
              </div>
            )}
            <div className="mt-3 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                <span className="font-medium">{formData.body.length}</span> حرف
              </p>
              <div className="flex gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  formData.body.length >= 10 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-100 text-gray-500'
                }`}>
                  {formData.body.length >= 10 ? '✓ الحد الأدنى' : 'الحد الأدنى: 10'}
                </span>
              </div>
            </div>
          </div>

          {/* User ID Input */}
          <div className="mb-10">
            <label htmlFor="userId" className="flex items-center text-base font-bold text-gray-800 mb-3">
              <span className="bg-blue-100 text-blue-600 rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">3</span>
              معرف المستخدم
            </label>
            <input
              type="number"
              id="userId"
              name="userId"
              value={formData.userId}
              onChange={handleChange}
              min="1"
              className="w-full sm:w-48 px-5 py-4 text-lg border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300 hover:border-gray-300"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-3 text-lg"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  جاري النشر...
                </>
              ) : (
                <>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  نشر المقال
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => router.back()}
              disabled={loading}
              className="sm:w-40 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-lg disabled:opacity-50"
            >
              إلغاء
            </button>
          </div>
        </div>
      </form>

      {/* Info Cards */}
      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 rounded-2xl p-5">
          <div className="flex gap-3">
            <div className="bg-blue-500 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-blue-900 mb-1">ملاحظة</h3>
              <p className="text-sm text-blue-800 leading-relaxed">
                هذا مثال تجريبي - البيانات لن يتم حفظها فعلياً
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-2xl p-5">
          <div className="flex gap-3">
            <div className="bg-green-500 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-green-900 mb-1">نصيحة</h3>
              <p className="text-sm text-green-800 leading-relaxed">
                اكتب عنواناً واضحاً ومحتوى مفيداً للقراء
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}