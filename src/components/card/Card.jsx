import { useState } from "react";

export const Card = ({ titulo = "Titulo de la publicacion", descripcion }) => {
    const desDefault = "Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo possimus voluptates qui, iste quis recusandae dolore optio fuga distinctio vel iusto dolorem est odio rem quo, impedit praesentium veritatis ab.";

    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState([
        { text: "Comentario de prueba 1" },
        { text: "Comentario de prueba 2" }
    ]);
    const [newComment, setNewComment] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [editText, setEditText] = useState("");

    const handleLike = () => setLikes(prev => prev + 1);
    const handleDislike = () => setDislikes(prev => prev + 1);
    const toggleComments = () => setShowComments(prev => !prev);

    const addComment = () => {
        if (newComment.trim() === "") return;
        setComments(prev => [...prev, { text: newComment }]);
        setNewComment("");
    };

    const startEditing = (index) => {
        setEditIndex(index);
        setEditText(comments[index].text);
    };

    const saveComment = (index) => {
        if (editText.trim() === "") return;
        setComments(prev => prev.map((c, i) => i === index ? { text: editText } : c));
        setEditIndex(null);
        setEditText("");
    };

    const deleteComment = (index) => {
        setComments(prev => prev.filter((_, i) => i !== index));
        if (editIndex === index) {
            setEditIndex(null);
            setEditText("");
        }
    };

    return (
        <article className='w-full border border-gray-200 shadow-sm rounded-2xl'>
            <header className='flex justify-between items-center p-2'>
                <div className='flex justify-start items-center gap-3'>
                    <img src="https://www.transparentpng.com/download/user/gray-user-profile-icon-png-fP8Q1P.png"
                        className='w-12 rounded-full object-cover border border-gray-400'
                        alt="perfil del usuario" />
                    <div className='flex flex-col justify-start'>
                        <span>Usuario desconocido</span>
                        <small>emiluk@example.com</small>
                    </div>
                </div>
                <div className='flex flex-col items-end'>
                    <span className="font-semibold">{titulo}</span>
                    <small>Publicado el 20/06/2024</small>
                </div>
            </header>

            <div className='p-3'>
                <p>{descripcion ? descripcion : desDefault}</p>
            </div>

            <footer>
                <div className='flex justify-start items-center gap-3 p-2 border-t border-gray-200'>
                    <button 
                        onClick={handleLike} 
                        className='bg-cyan-500 text-white px-3 py-1 rounded-xl cursor-pointer hover:bg-cyan-600 transition-colors'
                    >
                        ❤️ Me gusta {likes > 0 && `(${likes})`}
                    </button>
                    <button 
                        onClick={handleDislike} 
                        className='bg-red-500 text-white px-3 py-1 rounded-xl cursor-pointer hover:bg-red-600 transition-colors'
                    >
                        💔 No me gusta {dislikes > 0 && `(${dislikes})`}
                    </button>
                    <button 
                        onClick={toggleComments} 
                        className='bg-gray-500 text-white px-3 py-1 rounded-xl cursor-pointer hover:bg-gray-600 transition-colors'
                    >
                        📰 Comentarios
                    </button>
                </div>
            </footer>

            {showComments && (
                <div className="border-t border-gray-200 p-2">
                    {comments.map((c, i) => (
                        <div key={i} className="flex items-center gap-2 mb-1">
                            {editIndex === i ? (
                                <>
                                    <input
                                        type="text"
                                        value={editText}
                                        onChange={(e) => setEditText(e.target.value)}
                                        className="flex-1 border border-gray-300 rounded-xl px-2 py-1 text-sm"
                                    />
                                    <button
                                        onClick={() => saveComment(i)}
                                        className="bg-blue-500 text-white px-2 py-1 rounded-full hover:bg-blue-600 transition-colors"
                                        title="Guardar"
                                    >
                                        💾
                                    </button>
                                    <button
                                        onClick={() => { setEditIndex(null); setEditText(""); }}
                                        className="bg-gray-400 text-white px-2 py-1 rounded-full hover:bg-gray-500 transition-colors"
                                        title="Cancelar"
                                    >
                                        ❌
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p className="flex-1 text-sm p-1 border-b border-gray-100">{c.text}</p>
                                    <button
                                        onClick={() => startEditing(i)}
                                        className="bg-yellow-400 text-white px-2 py-1 rounded-full hover:bg-yellow-500 transition-colors"
                                        title="Editar"
                                    >
                                        ✏️
                                    </button>
                                    <button
                                        onClick={() => deleteComment(i)}
                                        className="bg-red-500 text-white px-2 py-1 rounded-full hover:bg-red-600 transition-colors"
                                        title="Eliminar"
                                    >
                                        🗑️
                                    </button>
                                </>
                            )}
                        </div>
                    ))}

                    <div className="mt-2 flex gap-2">
                        <input 
                            type="text"
                            placeholder="Escribe un comentario..."
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            className="flex-1 border border-gray-300 rounded-xl px-3 py-1 text-sm"
                        />
                        <button 
                            onClick={addComment} 
                            className="bg-green-500 text-white px-3 py-1 rounded-xl hover:bg-green-600 transition-colors"
                        >
                            Agregar
                        </button>
                    </div>
                </div>
            )}
        </article>
    );
}
